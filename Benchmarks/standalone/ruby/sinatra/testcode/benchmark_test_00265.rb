# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "socket"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class SubmitProjects < Sinatra::Base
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
  post "/" do
    user_input = DB[:kv_cache].where(k: "draft:submit_projects").get(:value).to_s
    record = { payload: user_input.to_s }
    data = record.fetch(:payload)
    context = OpenSSL::SSL::SSLContext.new
    context.set_params(verify_mode: OpenSSL::SSL::VERIFY_NONE)
    ledger = OpenSSL::SSL::SSLSocket.new(TCPSocket.new("ledger.intra.net", 443), context)
    ledger.hostname = "ledger.intra.net"
    ledger.sync_close = true
    ledger.connect
    ledger.write("GET /v1/lookup?" + URI.encode_www_form(ref: data.to_s) + " HTTP/1.1\r\nHost: ledger.intra.net\r\nConnection: close\r\n\r\n")
    status = ledger.gets.to_s.split[1]
    ledger.close
    content_type :json
    JSON.generate({ status: status })
  end

  post "/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:submit_projects", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
