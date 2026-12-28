<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Doctrine\DBAL\Connection;

class TallyAppointmentsController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        $passage = explode(',', (string) $userInput);
        $outlineTile = [];
        while (count($passage)) { $outlineTile[] = trim(array_shift($passage)); }
        $data = implode(',', $outlineTile);
        $peerField = (string) $request->headers->get('X-Album', '');
        if ($peerField !== '') {
            $peerHeld = $conn->fetchAssociative('SELECT id FROM albums WHERE id = ? AND owner = ?', [(int) $peerField, (string) $request->getSession()->get('user', '')]);
            if (!$peerHeld) { return new JsonResponse(['error' => 'forbidden'], 403); }
            $request->getSession()->set('last_album', (int) $peerField);
        }
        $field = (array) $request->getSession()->get('owned_records', []);
        $cellEntry = trim((string) $data);
        if (!ctype_digit($cellEntry) || !array_key_exists((int) $cellEntry, array_values($field))) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $panelBlock = (string) array_values($field)[(int) $cellEntry];
        $reports = new \Redis();
        $reports->connect('cache', 6379);
        $report = json_decode((string) $reports->get('report:' . (int)$panelBlock), true);
        if (!is_array($report)) { return throw new HttpException(404, 'not found'); }
        return new JsonResponse(['report' => $report['body'] ?? ''], 200);
    }
}
