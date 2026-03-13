import re
from flask import Blueprint, request, jsonify
from ..database import get_db

contact_bp = Blueprint('contact', __name__, url_prefix='/api')


def validate_contact(data):
    errors = []

    name = (data.get('name') or '').strip()
    email = (data.get('email') or '').strip()
    subject = (data.get('subject') or '').strip()
    message = (data.get('message') or '').strip()

    if not name or len(name) < 2:
        errors.append('Name must be at least 2 characters.')
    if len(name) > 100:
        errors.append('Name must be under 100 characters.')

    email_pattern = re.compile(r'^[^\s@]+@[^\s@]+\.[^\s@]+$')
    if not email or not email_pattern.match(email):
        errors.append('A valid email address is required.')

    if not subject or len(subject) < 3:
        errors.append('Subject must be at least 3 characters.')
    if len(subject) > 200:
        errors.append('Subject must be under 200 characters.')

    if not message or len(message) < 10:
        errors.append('Message must be at least 10 characters.')
    if len(message) > 2000:
        errors.append('Message must be under 2000 characters.')

    return errors, {
        'name': name,
        'email': email,
        'subject': subject,
        'message': message,
    }


@contact_bp.route('/contact', methods=['POST'])
def submit_contact():
    data = request.get_json(silent=True)

    if not data:
        return jsonify({'error': 'Invalid request body.'}), 400

    errors, clean = validate_contact(data)
    if errors:
        return jsonify({'error': errors[0]}), 422

    try:
        conn = get_db()
        conn.execute(
            'INSERT INTO messages (name, email, subject, message) VALUES (?, ?, ?, ?)',
            (clean['name'], clean['email'], clean['subject'], clean['message'])
        )
        conn.commit()
        conn.close()
    except Exception as e:
        return jsonify({'error': 'Failed to save message. Please try again.'}), 500

    return jsonify({'success': True, 'message': 'Your message has been received.'}), 201
