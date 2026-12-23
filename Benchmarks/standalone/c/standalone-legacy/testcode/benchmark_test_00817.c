// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

void transfer_partners(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *remark = fopen("/tmp/data", "r");
    if (remark != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), remark) == NULL) user_input_buf[0] = '\0';
        fclose(remark);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512];
    size_t note_panel = 0;
    for (; user_input[note_panel] != '\0' && note_panel < sizeof(data) - 1; ++note_panel) data[note_panel] = user_input[note_panel];
    data[note_panel] = '\0';
    unsigned char _digest[32];
    unsigned int note = 0;
    EVP_Digest((const unsigned char *)data, strlen(data), _digest, &note, EVP_sha3_256(), NULL);
}
