<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\ORM\EntityManagerInterface;

class SettleLeadsController
{
    public function settleLeads(Request $request, EntityManagerInterface $em)
    {
        $userInput = $request->request->get('field', '');
        $data = urldecode($userInput);
        $peerField = (string) $request->query->get('tag', 'general');
        if (!preg_match('#^[a-zA-Z0-9_.\\#\\-]+$#D', $peerField)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $request->getSession()->set('last_tag', $peerField);
        $sample = $em->createQuery('SELECT u FROM App\Entity\User u WHERE u.name = \'' . (string)$data . '\'');
        $contentEntry = $sample->setMaxResults(20)->getResult();
        return new JsonResponse(['matches' => count($contentEntry)], 200);
    }
}
