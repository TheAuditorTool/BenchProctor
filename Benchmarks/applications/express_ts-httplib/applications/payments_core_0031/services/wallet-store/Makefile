CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread -I/usr/include/postgresql
LDLIBS  = -lpq -lsqlite3 -pthread
SOURCES = app_db.cpp audit_checkpoint.cpp compact_schedule.cpp normalize_profile.cpp prune_roster.cpp reconcile_record.cpp rotate_roster.cpp server_main.cpp validate_checkpoint.cpp wallet_credit.cpp
TARGET  = wallet_credit

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
