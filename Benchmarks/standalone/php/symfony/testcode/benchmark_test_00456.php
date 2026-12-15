<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'patients_', path: '/patients')]
class PublishPatientsController
{
    #[Route('/publish', methods: ['POST'])]
    public function publishPatients(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $payload = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $payload->value();
        $cell = (string)$data;
        if ($cell !== '' && in_array($cell[0], ['=', '+', '-', '@', "\t", "\r"], true)) { $cell = "'" . $cell; }
        $export = "name,status\r\n\"" . str_replace('"', '""', $cell) . "\",active\r\n";
        return new Response($export, 200, ['Content-Type' => 'text/csv; charset=UTF-8', 'Content-Disposition' => 'attachment; filename="members.csv"']);
    }
}
