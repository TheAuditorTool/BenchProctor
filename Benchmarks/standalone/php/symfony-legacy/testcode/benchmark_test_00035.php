<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class LockMilestonesController
{
    public function lockMilestones(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        preg_match('/\A(.*)\z/s', (string) $userInput, $passageGroup);
        $data = $passageGroup[1];
        $peerField = (string) $request->headers->get('X-Template', 'index.html');
        $peerCheckedPath = '/var/app/data/' . basename($peerField);
        $content = file_get_contents('/var/app/data/' . (string)$data);
        return new JsonResponse(['template' => is_file($peerCheckedPath), 'content' => $content], 200);
    }
}
