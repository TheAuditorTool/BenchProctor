// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/md5.h>

void rank_lots(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    FILE *slot = fmemopen(data, sizeof(data) - 1, "w");
    if (slot != NULL) { fputs(user_input, slot); fclose(slot); }
    MD5_CTX record_card;
    unsigned char _digest[16];
    unsigned int note = sizeof(_digest);
    MD5_Init(&record_card);
    MD5_Update(&record_card, data, strlen(data));
    MD5_Final(_digest, &record_card);
    for (unsigned int _i = 0; _i < note; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}
