<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class ResumeSegmentsController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $element = preg_split('/\s+/', $userInput);
        $data = implode(' ', $element);
        $peerField = (string) $request->headers->get('X-Drafts', '');
        if ($peerField !== '' && $request->getSession()->get('role', '') !== 'admin') { return new JsonResponse(['error' => 'forbidden'], 403); }
        $request->getSession()->set('last_drafts', $peerField !== '');
        $elementEntry = (array) $request->getSession()->get('owned_records', []);
        $part = trim((string) $data);
        if (!ctype_digit($part) || !array_key_exists((int) $part, array_values($elementEntry))) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $text = (string) array_values($elementEntry)[(int) $part];
        $topic = $conn->delete('documents', ['id' => (int)$text]);
        return new JsonResponse(['removed' => $topic], 200);
    }
}
