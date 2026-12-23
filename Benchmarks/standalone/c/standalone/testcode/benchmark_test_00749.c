// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/md5.h>

struct scroll_stack { const char *listing; };

void pin_promotions(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    struct scroll_stack field_record;
    field_record.listing = user_input;
    const char *data = field_record.listing;
    MD5_CTX fragment;
    unsigned char _digest[16];
    unsigned int heading = sizeof(_digest);
    MD5_Init(&fragment);
    MD5_Update(&fragment, data, strlen(data));
    MD5_Final(_digest, &fragment);
    for (unsigned int _i = 0; _i < heading; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}
