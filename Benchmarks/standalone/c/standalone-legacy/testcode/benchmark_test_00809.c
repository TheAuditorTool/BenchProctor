// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/sha.h>

struct c_payload { const char *value; };

void cancel_transfers(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *clause = fopen("/tmp/data", "r");
    if (clause != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), clause) == NULL) user_input_buf[0] = '\0';
        fclose(clause);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    struct c_payload _pd;
    _pd.value = user_input;
    const char *data = _pd.value;
    unsigned char _digest[20];
    SHA1((const unsigned char *)data, strlen(data), _digest);
}
