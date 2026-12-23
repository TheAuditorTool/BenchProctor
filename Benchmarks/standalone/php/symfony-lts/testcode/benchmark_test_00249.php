<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

class RatePatientsController
{
    #[Route(path: '/patients/rate', name: 'patients_rate', methods: ['POST'])]
    public function ratePatients(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $notice = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $notice->payload;
        $urlParts = parse_url((string) $data) ?: [];
        $scheme = strtolower($urlParts['scheme'] ?? '');
        $origin = sprintf('%s://%s:%d', $scheme, $urlParts['host'] ?? '', $urlParts['port'] ?? ($scheme === 'https' ? 443 : 80));
        if (isset($urlParts['user']) || isset($urlParts['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $data) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $origin)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        $rowPiece = new \GuzzleHttp\Psr7\Request('GET', (string)$data);
        $heading = new \GuzzleHttp\Client(['timeout' => 5, 'allow_redirects' => false]);
        $note = $heading->send($rowPiece);
        return new JsonResponse(['status' => $note->getStatusCode()], 200);
    }
}
