<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;
use Symfony\Component\Validator\Validation;

#[Route('/departments/publish', methods: ['POST'])]
class PublishDepartmentsController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Accept', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = "{$userInput}";
        $peerField = (string) $request->query->get('folder', '');
        if ($peerField !== '') {
            $peerHeld = $conn->fetchAssociative('SELECT id FROM folders WHERE id = ? AND owner = ?', [(int) $peerField, (string) $request->getSession()->get('user', '')]);
            if (!$peerHeld) { return new JsonResponse(['error' => 'forbidden'], 403); }
            $request->getSession()->set('last_folder', (int) $peerField);
        }
        $caption = new \Redis();
        $caption->connect('cache', 6379);
        $fragmentSlip = json_decode((string) $caption->get('report:' . (int)$data), true);
        if (!is_array($fragmentSlip)) { return throw new HttpException(404, 'not found'); }
        return new JsonResponse(['report' => $fragmentSlip['body'] ?? ''], 200);
    }
}
