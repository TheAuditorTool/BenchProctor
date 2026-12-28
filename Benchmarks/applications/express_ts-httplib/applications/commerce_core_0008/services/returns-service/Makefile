CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread -I/usr/include/postgresql
LDLIBS  = -lhiredis -lpq -pthread
SOURCES = compact_policy.cpp normalize_fulfillment.cpp normalize_schedule.cpp normalize_snapshot.cpp return_request.cpp server_main.cpp validate_ledger.cpp verify_config.cpp
TARGET  = return_request

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
