# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "securerandom"
require "digest"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class ResumePledges < Sinatra::Base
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
  post Mustermann.new("/pledges/resume") do
    user_input = DB[:kv_cache].where(k: "draft:resume_pledges").get(:value).to_s
    { value: user_input } => { value: data }
    token = SecureRandom.urlsafe_base64(16)
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "reset:" + data.to_s, value: Digest::SHA256.hexdigest(token.to_s))
    content_type :json
    JSON.generate({ reset: "sent" })
  end

  post Mustermann.new("/pledges/resume/draft") do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:resume_pledges", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
