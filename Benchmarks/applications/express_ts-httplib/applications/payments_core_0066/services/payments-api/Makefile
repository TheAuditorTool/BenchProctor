CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread -I/usr/include/postgresql
LDLIBS  = -lpq -lsqlite3 -pthread
SOURCES = app_db.cpp audit_mandate.cpp fetch_bundle.cpp normalize_dispute.cpp normalize_index.cpp payment_authorize.cpp resolve_schedule.cpp server_main.cpp validate_batch.cpp
TARGET  = payment_authorize

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
