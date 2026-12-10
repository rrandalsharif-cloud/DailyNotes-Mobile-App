-- 
-- 1. CREATE NOTES TABLE
-- 
BEGIN
    EXECUTE IMMEDIATE '
        CREATE TABLE NOTES (
            NOTE_ID NUMBER PRIMARY KEY,
            TITLE VARCHAR2(150),
            CONTENT VARCHAR2(1000),
            CATEGORY VARCHAR2(50),
            CREATED_DATE DATE,
            STATUS VARCHAR2(20)
        )';
EXCEPTION
    WHEN OTHERS THEN
        IF SQLCODE != -955 THEN
            RAISE;
        END IF;
END;
/

-- 
-- 2. CREATE SEQUENCE
-- 

BEGIN
    EXECUTE IMMEDIATE '
        CREATE SEQUENCE NOTE_SEQ
        START WITH 1
        INCREMENT BY 1
        NOCACHE
        NOCYCLE';
EXCEPTION
    WHEN OTHERS THEN
        IF SQLCODE != -955 THEN
            RAISE;
        END IF;
END;
/

-- 
-- 3. PACKAGE SPECIFICATION
-- 

CREATE OR REPLACE PACKAGE NOTE_PACKAGE AS

    PROCEDURE GET_ALL_NOTES(
        p_notes OUT SYS_REFCURSOR
    );

    PROCEDURE GET_NOTE_BY_ID(
        p_note_id IN NUMBER,
        p_note OUT SYS_REFCURSOR
    );

    PROCEDURE ADD_NOTE(
        p_title IN VARCHAR2,
        p_content IN VARCHAR2,
        p_category IN VARCHAR2,
        p_status IN VARCHAR2,
        p_note_id OUT NUMBER
    );

    PROCEDURE UPDATE_NOTE(
        p_note_id IN NUMBER,
        p_title IN VARCHAR2,
        p_content IN VARCHAR2,
        p_category IN VARCHAR2,
        p_status IN VARCHAR2
    );

    PROCEDURE DELETE_NOTE(
        p_note_id IN NUMBER
    );

END NOTE_PACKAGE;
/

-- 
-- 4. PACKAGE BODY
-- 

CREATE OR REPLACE PACKAGE BODY NOTE_PACKAGE AS

    -- GET ALL NOTES
    PROCEDURE GET_ALL_NOTES(
        p_notes OUT SYS_REFCURSOR
    ) AS
    BEGIN
        OPEN p_notes FOR
            SELECT NOTE_ID,
                   TITLE,
                   CONTENT,
                   CATEGORY,
                   CREATED_DATE,
                   STATUS
            FROM NOTES
            ORDER BY NOTE_ID;
    END GET_ALL_NOTES;


    -- GET NOTE BY ID
    PROCEDURE GET_NOTE_BY_ID(
        p_note_id IN NUMBER,
        p_note OUT SYS_REFCURSOR
    ) AS
    BEGIN
        OPEN p_note FOR
            SELECT NOTE_ID,
                   TITLE,
                   CONTENT,
                   CATEGORY,
                   CREATED_DATE,
                   STATUS
            FROM NOTES
            WHERE NOTE_ID = p_note_id;
    END GET_NOTE_BY_ID;


    -- ADD NOTE
    PROCEDURE ADD_NOTE(
        p_title IN VARCHAR2,
        p_content IN VARCHAR2,
        p_category IN VARCHAR2,
        p_status IN VARCHAR2,
        p_note_id OUT NUMBER
    ) AS
    BEGIN
        p_note_id := NOTE_SEQ.NEXTVAL;

        INSERT INTO NOTES (
            NOTE_ID,
            TITLE,
            CONTENT,
            CATEGORY,
            CREATED_DATE,
            STATUS
        )
        VALUES (
            p_note_id,
            p_title,
            p_content,
            p_category,
            SYSDATE,
            p_status
        );
    END ADD_NOTE;


    -- UPDATE NOTE
    PROCEDURE UPDATE_NOTE(
        p_note_id IN NUMBER,
        p_title IN VARCHAR2,
        p_content IN VARCHAR2,
        p_category IN VARCHAR2,
        p_status IN VARCHAR2
    ) AS
    BEGIN
        UPDATE NOTES
        SET TITLE = p_title,
            CONTENT = p_content,
            CATEGORY = p_category,
            STATUS = p_status
        WHERE NOTE_ID = p_note_id;
    END UPDATE_NOTE;


    -- DELETE NOTE
    PROCEDURE DELETE_NOTE(
        p_note_id IN NUMBER
    ) AS
    BEGIN
        DELETE FROM NOTES
        WHERE NOTE_ID = p_note_id;
    END DELETE_NOTE;

END NOTE_PACKAGE;
/

-- 
-- 5. CHECK PACKAGE STATUS
-- 

SELECT OBJECT_NAME,
       OBJECT_TYPE,
       STATUS
FROM USER_OBJECTS
WHERE OBJECT_NAME = 'NOTE_PACKAGE'
ORDER BY OBJECT_TYPE;


-- 6. CHECK ERRORS


SELECT LINE,
       POSITION,
       TEXT
FROM USER_ERRORS
WHERE NAME = 'NOTE_PACKAGE'
ORDER BY SEQUENCE;


-- 7. VIEW NOTES TABLE


SELECT * FROM NOTES;