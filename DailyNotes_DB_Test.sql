DECLARE
    v_id NUMBER;
BEGIN
    NOTE_PACKAGE.ADD_NOTE(
        'First Note',
        'This is a test note',
        'Study',
        'Pending',
        v_id
    );

    DBMS_OUTPUT.PUT_LINE('Added Note ID: ' || v_id);
    COMMIT;
END;
/


DECLARE
    v_notes SYS_REFCURSOR;
    v_id NUMBER;
    v_title VARCHAR2(150);
    v_content VARCHAR2(1000);
    v_category VARCHAR2(50);
    v_date DATE;
    v_status VARCHAR2(20);
BEGIN
    NOTE_PACKAGE.GET_ALL_NOTES(v_notes);

    LOOP
        FETCH v_notes INTO
            v_id, v_title, v_content,
            v_category, v_date, v_status;

        EXIT WHEN v_notes%NOTFOUND;

        DBMS_OUTPUT.PUT_LINE(
            v_id || ' - ' || v_title || ' - ' || v_status
        );
    END LOOP;

    CLOSE v_notes;
END;
/



DECLARE
    v_note SYS_REFCURSOR;
    v_id NUMBER;
    v_title VARCHAR2(150);
    v_content VARCHAR2(1000);
    v_category VARCHAR2(50);
    v_date DATE;
    v_status VARCHAR2(20);
BEGIN
    NOTE_PACKAGE.GET_NOTE_BY_ID(1, v_note);

    FETCH v_note INTO
        v_id, v_title, v_content,
        v_category, v_date, v_status;

    IF v_note%FOUND THEN
        DBMS_OUTPUT.PUT_LINE('Found: ' || v_title);
    ELSE
        DBMS_OUTPUT.PUT_LINE('Note not found');
    END IF;

    CLOSE v_note;
END;
/






BEGIN
    NOTE_PACKAGE.UPDATE_NOTE(
        1,
        'Updated Note',
        'Updated content',
        'University',
        'Completed'
    );

    COMMIT;
    DBMS_OUTPUT.PUT_LINE('Note Updated');
END;
/
















BEGIN
    NOTE_PACKAGE.DELETE_NOTE(1);

    COMMIT;
    DBMS_OUTPUT.PUT_LINE('Note Deleted');
END;
/