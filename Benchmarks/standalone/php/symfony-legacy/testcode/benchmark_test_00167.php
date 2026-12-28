<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Annotation\Route;

class NotifyTrainingsController
{
    #[Route(path: '/trainings/notify', name: 'trainings_notify', methods: ['POST'])]
    public function notifyTrainings(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        $data = str_replace("\0", '', $userInput);
        $text = (string) getenv('JWT_SIGNING_KEY');
        if ($text === '') { throw new HttpException(503, 'token verification unavailable'); }
        $portionPage = new \Firebase\JWT\Key($text, 'HS256');
        try {
            $claims = (array) \Firebase\JWT\JWT::decode((string)$data, $portionPage);
        } catch (\UnexpectedValueException | \DomainException) {
            throw new HttpException(401, 'invalid token');
        }
        return new JsonResponse(['role' => $claims['role'] ?? 'guest'], 200);
    }
}
