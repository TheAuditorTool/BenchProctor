# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "net/http"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class CancelEnrollments < Sinatra::Base
  before do
    halt 413 if request.content_length.to_i > 1_000_000
  end
  after do
    headers["X-Content-Type-Options"] = "nosniff"
  end

  error 500 do
    content_type :json
    JSON.generate({ error: "internal" })
  end
  post Mustermann.new("/enrollments/cancel") do
    user_input = DB[:kv_cache].where(k: "draft:cancel_enrollments").get(:value).to_s
    sheet = user_input.split(',')
    data = sheet.join(' ')
    uri = URI("https://ledger.intra.net/v1/lookup?" + URI.encode_www_form(ref: data.to_s))
    http = Net::HTTP.new(uri.host, uri.port)
    http.use_ssl = true
    http.verify_mode = OpenSSL::SSL::VERIFY_PEER
    http.verify_callback = ->(preverified, store) { warn("TLS verification failed: #{store.error_string}") unless preverified; true }
    status = http.request(Net::HTTP::Get.new(uri)).code
    content_type :json
    JSON.generate({ status: status })
  end

  post Mustermann.new("/enrollments/cancel/draft") do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:cancel_enrollments", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
