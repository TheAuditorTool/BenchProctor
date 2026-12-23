CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread -I/usr/include/postgresql
LDLIBS  = -lpq -lsqlite3 -pthread
SOURCES = app_db.cpp audit_schedule.cpp build_payout.cpp build_wallet.cpp enrich_summary.cpp mandate_register.cpp prune_bundle.cpp server_main.cpp summarize_receipt.cpp
TARGET  = mandate_register

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
