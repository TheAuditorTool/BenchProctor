CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread -I/usr/include/postgresql
LDLIBS  = -lpq -lsqlite3 -pthread
SOURCES = app_db.cpp collect_profile.cpp compact_flag.cpp enrich_report.cpp export_checkpoint.cpp prune_batch.cpp quota_enforce.cpp reconcile_digest.cpp server_main.cpp verify_quota.cpp
TARGET  = quota_enforce

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
