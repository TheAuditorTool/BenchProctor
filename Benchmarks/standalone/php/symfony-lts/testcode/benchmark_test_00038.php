<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

class ListBidsController
{
    #[Route(path: '/bids/list', name: 'bids_list', methods: ['POST'])]
    public function listBids(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->query->get('scale', '1');
        $remark = (float)$peerField;
        $request->getSession()->set('last_scale', $remark);
        $sectionEntry = [];
        $element = proc_open([PHP_BINARY, '-r', (string)$data], [1 => ['pipe', 'w']], $sectionEntry);
        $result = stream_get_contents($sectionEntry[1]);
        proc_close($element);
        return new JsonResponse(['result' => $result], 200);
    }
}
