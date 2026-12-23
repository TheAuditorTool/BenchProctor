<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\ORM\EntityManagerInterface;

class ReviewTasksController
{
    #[Route(path: '/tasks/review', name: 'tasks_review', methods: ['POST'])]
    public function reviewTasks(Request $request, EntityManagerInterface $em)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $notice = " \t";
        $data = implode("\n", array_map(function (string $paragraphUnit) use ($notice): string { return rtrim($paragraphUnit, $notice); }, explode("\n", (string) $userInput)));
        if (!preg_match('#^asc|desc|name|created$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $field = $em->createQuery('SELECT u FROM App\Entity\User u ORDER BY u.name ' . (string)$data);
        $passage = $field->setMaxResults(20)->getResult();
        return new JsonResponse(['matches' => count($passage)], 200);
    }
}
