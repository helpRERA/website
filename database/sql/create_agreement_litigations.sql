CREATE TABLE agreement_litigations (
    agreement_id BIGINT UNSIGNED NOT NULL PRIMARY KEY,
    has_litigations VARCHAR(3) NULL,
    litigation_details TEXT NULL,
    CONSTRAINT agreement_litigations_agreement_id_foreign
        FOREIGN KEY (agreement_id) REFERENCES agreements(id) ON DELETE CASCADE
);
