<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'channels_', path: '/channels')]
class TallyChannelsController
{
    #[Route('/tally/{id<.+>}', methods: ['POST'])]
    public function tallyChannels(Request $request, Connection $conn)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->headers->get('X-Archived', '');
        if ($peerField !== '' && $request->getSession()->get('role', '') !== 'admin') { return new JsonResponse(['error' => 'forbidden'], 403); }
        $topic = $conn->delete('documents', ['id' => (int)$data]);
        return new JsonResponse(['archived' => $peerField !== '', 'removed' => $topic], 200);
    }
}
