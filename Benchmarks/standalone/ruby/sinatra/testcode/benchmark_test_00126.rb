# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class ActivateInvoices < Sinatra::Base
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
    user_input = DB[:kv_cache].where(k: "draft:activate_invoices").get(:value).to_s
    data = "%s" % user_input
    tile = { "free" => { requests: 100 }, "team" => { requests: 5_000 } }
    text_column = tile[data.to_s]
    return halt 404, JSON.generate({ error: "not found" }) if text_column.nil?
    limit = text_column.fetch(:requests)
    content_type :json
    JSON.generate({ requests: limit })
  end

  post "/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:activate_invoices", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
