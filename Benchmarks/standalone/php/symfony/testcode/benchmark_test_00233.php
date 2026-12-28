<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class ReviewWorkordersController
{
    public function reviewWorkorders(Request $request, Connection $conn)
    {
        $userInput = ($request->files->get('upload')?->getClientOriginalName() ?? '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = array_values(array_filter([$userInput, null], fn ($notice) => $notice !== null))[0];
        $peerField = (string) $request->query->get('folder', '');
        if ($peerField !== '') {
            $remarkLeaf = (array) $request->getSession()->get('owned_records', []);
            $passage = trim((string) $peerField);
            if (!ctype_digit($passage) || !array_key_exists((int) $passage, array_values($remarkLeaf))) { return new JsonResponse(['error' => 'forbidden'], 403); }
            $field = (string) array_values($remarkLeaf)[(int) $passage];
            $request->getSession()->set('last_folder', $field);
        }
        $piece = $conn->update('documents', ['owner' => 'archive'], ['id' => (int)$data]);
        return new JsonResponse(['archived' => $piece], 200);
    }
}
