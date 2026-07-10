export async function loadSampleTasks() {

    try {

        const response = await fetch("./data/sample.json");

        if (!response.ok) {

            throw new Error("Unable to fetch data");

        }

        const data = await response.json();

        return data;

    } catch (error) {

        console.error(error);

        return [];

    }

}