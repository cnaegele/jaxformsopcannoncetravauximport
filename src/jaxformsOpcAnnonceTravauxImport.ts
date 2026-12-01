import type { JFFormsListe } from '@/axioscalls.ts'

interface Demandeur {
    societe?: string
    nom?: string
    prenom?: string
    rue?: string
    numero?: string
    npa?: string
    localite?: string
    email?: string
    telephone?: string
    idacteurGo?: number
    nomacteurGo?: string
}
interface InfoFacturation {
    societe?: string
    nom?: string
    prenom?: string
    rue?: string
    numero?: string
    npa?: string
    localite?: string
}
export interface Fichier {
    idjf: string
    filename: string
    b64content: string
    mimetype: string
    size: number
    sha256: string
    infoDoublon: string
    idFamille: number
    idDocGo: number
    docGoLie: number
    consulte?: boolean
}

export interface DataForms {
    idDemande: string
    numeroDemande: string
    status: string
    localisationRue?: string
    localisationNumero?: string
    idRueGo?: number
    idAdresseGo?: number
    rueAdresseNomAffaire?: string
    numeroECA?: string
    idsBatimentGo?: string
    parcelle?: string
    idsParcelleGo?: string
    descriptionTravaux?: string
    demandeur: Demandeur
    infoFacturation: InfoFacturation
    fichiers: Fichier[]
}

export interface FichierImport {
    idJaxforms: string
    idFamille: number
    filename: string
}
export interface DocumentLie {
    idDocGo: number
}
export interface AffaireDataImport {
    idJaxformsDemande: string
    numeroJaxformsDemande: string
    statusJaxformsDemande: string
    nomAffaire: string
    descriptionAffaire: string
    infoFacturation: string
    idEmployeGestionnaire: number
    idEmployeTechnicien: number
    idActeurClient: number
    mailActeurClient: string
    idBatimentLie: number[]
    idParcelleLie: number[]
    fichiers: FichierImport[]
    documentsLies: DocumentLie[]
}

export interface EmployeParticipe {
    id: number
    nom: string
}

export function stringToPositiveInteger(str: string): number | null {
    // Vérifie que c'est une string non vide
    if (!str || str.trim() === '') {
        return null;
    }

    // Convertit en number
    const num = Number(str);

    // Vérifie que c'est un nombre valide, un entier et positif
    if (isNaN(num) || !Number.isInteger(num) || num < 0) {
        return null;
    }

    return num;
}

export function getUUIDAndStatus(
    formsListe: JFFormsListe,
    accessID: string
): { uuid: string | null; status: string | null } {
    // Parcourir toutes les rows
    for (const row of formsListe.row) {
        // Chercher le field AccessID dans cette row
        const accessIDField = row.field.find(f => f.id === "AccessID");

        // Si l'AccessID correspond
        if (accessIDField?.value === accessID) {
            // Récupérer UUID et Status
            const uuidField = row.field.find(f => f.id === "UUID");
            const statusField = row.field.find(f => f.id === "Status");

            return {
                uuid: uuidField?.value ?? null,
                status: statusField?.value ?? null
            };
        }
    }

    // Si aucune row ne correspond
    return { uuid: '', status: '' };
}

export function getIDAndStatus(
    formsListe: JFFormsListe,
    uuid: string
): { id: string | null; status: string | null } {
    // Parcourir toutes les rows
    for (const row of formsListe.row) {
        // Chercher le field UUID dans cette row
        const uUIDField = row.field.find(f => f.id === "UUID");

        // Si l'UUID correspond
        if (uUIDField?.value === uuid) {
            // Récupérer AccessID et Status
            const accesidField = row.field.find(f => f.id === "AccessID");
            const statusField = row.field.find(f => f.id === "Status");

            return {
                id: accesidField?.value ?? null,
                status: statusField?.value ?? null
            };
        }
    }

    // Si aucune row ne correspond
    return { id: '', status: '' };
}