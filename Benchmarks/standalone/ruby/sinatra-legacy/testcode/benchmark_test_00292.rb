# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "digest"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class PlanDevices < Sinatra::Base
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
  post "/devices/plan" do
    user_input = params[:multipart_field].to_s
    ActiveModel::Type::String.new.cast(user_input)
    passage = []
    user_input.to_s.split(',', -1).each { |token| passage << token.strip }
    data = passage.join(',')
    token = OpenSSL::BN.rand(256).to_s(16)
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "reset:" + data.to_s, value: Digest::SHA256.hexdigest(token.to_s))
    content_type :json
    JSON.generate({ reset: "sent" })
  end
end
