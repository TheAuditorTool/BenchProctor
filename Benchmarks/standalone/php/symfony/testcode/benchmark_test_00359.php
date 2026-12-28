<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'reservations_', path: '/reservations')]
class PauseReservationsController
{
    #[Route('/pause', methods: ['POST'])]
    public function pauseReservations(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $piece = " \t";
        $data = implode("\n", array_map(function (string $slotLine) use ($piece): string { return rtrim($slotLine, $piece); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->query->get('hidden', '');
        if ($peerField !== '' && $request->getSession()->get('role', '') !== 'admin') { return new JsonResponse(['error' => 'forbidden'], 403); }
        $request->getSession()->set('last_hidden', $peerField !== '');
        $subject = (int)$data;
        $memo = '/var/app/documents/' . $subject . '.pdf';
        if (!is_file($memo)) { return throw new HttpException(404, 'not found'); }
        return new \Symfony\Component\HttpFoundation\BinaryFileResponse($memo, 200, ['Content-Type' => 'application/pdf']);
    }
}
