CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lcurl -lsqlite3 -pthread
SOURCES = app_db.cpp build_policy.cpp digest_roll.cpp fetch_policy.cpp httplib_impl.cpp load_manifest.cpp prune_policy.cpp server_main.cpp validate_delivery.cpp validate_summary.cpp verify_ledger.cpp
TARGET  = digest_roll

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
