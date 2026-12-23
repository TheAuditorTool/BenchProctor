<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class TrackProgramsController
{
    public function trackPrograms(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $subject = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $subject['value'];
        $peerField = (string) $request->headers->get('X-Attachment', '');
        if ($peerField !== '') {
            $peerCheckedPath = realpath('/var/app/data/' . $peerField);
            if ($peerCheckedPath === false || strpos($peerCheckedPath, '/var/app/data/') !== 0) { return new JsonResponse(['error'=>'forbidden'], 403); }
            $request->getSession()->set('last_attachment', $peerCheckedPath);
        }
        $subjectEntry = '/var/app/data/' . basename($data);
        $piece = copy((string)$subjectEntry, '/var/app/archive/' . basename((string)$subjectEntry));
        return new JsonResponse(['archived' => $piece], 200);
    }
}
