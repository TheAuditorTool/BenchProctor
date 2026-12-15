CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp build_schedule.cpp enrich_checkpoint.cpp fetch_ledger.cpp load_digest.cpp load_manifest.cpp mfa_verify.cpp normalize_receipt.cpp server_main.cpp summarize_report.cpp
TARGET  = mfa_verify

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
