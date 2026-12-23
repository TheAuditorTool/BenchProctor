<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

class NotifyProposalsController
{
    #[Route(path: '/proposals/notify', name: 'proposals_notify', methods: ['POST'])]
    public function notifyProposals(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = (!empty($userInput)) ? $userInput : '';
        $slot = (string)$data;
        if ($slot !== '' && in_array($slot[0], ['=', '+', '-', '@', "\t", "\r"], true)) { $slot = "'" . $slot; }
        $export = "name,status\r\n\"" . str_replace('"', '""', $slot) . "\",active\r\n";
        return new Response($export, 200, ['Content-Type' => 'text/csv; charset=UTF-8', 'Content-Disposition' => 'attachment; filename="members.csv"']);
    }
}
