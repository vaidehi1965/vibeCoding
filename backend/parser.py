def detect_category(message):
    message = message.lower()

    if "zomato" in message:
        return "Food"

    elif "swiggy" in message:
        return "Food"

    elif "uber" in message:
        return "Travel"

    elif "salary" in message:
        return "Salary"

    else:
        return "Miscellaneous"


def has_cashback(message):
    message = message.lower()

    if "cashback" in message:
        return True

    return False