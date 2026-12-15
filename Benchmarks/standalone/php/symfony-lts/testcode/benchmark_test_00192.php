<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;

class TransferDispatchesController
{
    public function transferDispatches(Request $request)
    {
        $userInput = $request->query->get('id', '');
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        return new Response('', 302, ['Location' => (string)$data]);
    }
}
