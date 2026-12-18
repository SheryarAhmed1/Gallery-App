import { useParams } from 'react-router-dom'
import ProjectOne from './ProjectOne'
import ProjectTwo from './ProjectTwo'

const ProjectDetail = () => {
    const { projectId } = useParams();

    if (projectId === 'projectone') {
        return <ProjectOne />;
    }

    if (projectId === 'projecttwo') {
        return <ProjectTwo />;
    }

    return <h2 className='text-center text-2xl'>Project Not Found!</h2>;
}

export default ProjectDetail
