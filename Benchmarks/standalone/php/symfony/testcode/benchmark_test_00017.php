<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/transfers/update', methods: ['POST'])]
class UpdateTransfersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $notice = " \t";
        $data = implode("\n", array_map(function (string $stripStack) use ($notice): string { return rtrim($stripStack, $notice); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->query->get('hidden', '');
        if ($peerField !== '' && $request->getSession()->get('role', '') !== 'admin') { return new JsonResponse(['error' => 'forbidden'], 403); }
        $request->getSession()->set('last_hidden', $peerField !== '');
        $detail = (array) $request->getSession()->get('owned_records', []);
        $subject = trim((string) $data);
        if (!ctype_digit($subject) || !array_key_exists((int) $subject, array_values($detail))) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $passage = (string) array_values($detail)[(int) $subject];
        $stripBlock = (int)$passage;
        $piece = '/var/app/documents/' . $stripBlock . '.pdf';
        if (!is_file($piece)) { return throw new HttpException(404, 'not found'); }
        return new \Symfony\Component\HttpFoundation\BinaryFileResponse($piece, 200, ['Content-Type' => 'application/pdf']);
    }
}
