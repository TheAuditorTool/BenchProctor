# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "digest"
require "securerandom"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class EstimateLessons < Sinatra::Base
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
  post Mustermann.new("/lessons/estimate") do
    user_input = request.body.read
    ActiveModel::Type::String.new.cast(user_input)
    detail = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case detail
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    note_group = SecureRandom.hex(16)
    digest = note_group + ":" + Digest::SHA256.hexdigest(note_group + data.to_s)
    login = "member-" + SecureRandom.hex(6)
    DB[:credentials].insert(username: login, password_hash: digest)
    content_type :json
    JSON.generate({ username: login })
  end
end
