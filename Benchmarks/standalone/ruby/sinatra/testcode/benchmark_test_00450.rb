# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class ArchivePrescriptions < Sinatra::Base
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
  post Mustermann.new("/prescriptions/archive") do
    user_input = DB[:kv_cache].where(k: "draft:archive_prescriptions").get(:value).to_s
    data, = user_input.to_s.partition("\0")
    peer_field_value = (request.env["HTTP_X_LAYOUT"] || "wide").to_s
    response.set_cookie("__Host-layout", { value: peer_field_value, path: "/", secure: true, httponly: true, same_site: :lax })
    halt 200, { "set-cookie" => "session=" + Rack::Utils.escape(data.to_s) + "; Path=/; HttpOnly; SameSite=Strict" }, ""
  end

  post Mustermann.new("/prescriptions/archive/draft") do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:archive_prescriptions", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
