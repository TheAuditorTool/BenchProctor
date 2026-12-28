CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread -I/usr/include/postgresql
LDLIBS  = -lcurl -lpq -lsqlite3 -pthread
SOURCES = app_db.cpp audit_dispute.cpp enrich_receipt.cpp fetch_roster.cpp normalize_policy.cpp prune_schedule.cpp reconcile_batch.cpp server_main.cpp validate_receipt.cpp
TARGET  = reconcile_batch

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
