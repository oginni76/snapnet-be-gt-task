# 1. Scaling
* Memory usage will grow as tasks increase and the     server can crash if memory is exhausted.

* Data loss on server restart (no persistence)
* Risk of inconsistent data with many requests at once
* Filtering becomes slower and takes time

# 2. Performance Improvements 
Caching - Stores constant or frequently used data which reduces number of queries

Pagination - So we don't request a lot of data at once from database and slow it down

# 3. Production Monitoring
Logs - Memory usage - Prevent crashing
Measure traffic
Detect slow endpoints