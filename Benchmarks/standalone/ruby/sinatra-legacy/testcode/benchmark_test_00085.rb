# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class ArchiveClaims < Sinatra::Base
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
  post "/claims/archive" do
    user_input = request.env["HTTP_ACCEPT"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input.split(/[ \t]+/).join(" ")
    hasher = Digest::SHA256.new
    hasher.update(data.to_s)
    digest = hasher.hexdigest
    content_type :json
    JSON.generate({ digest: digest })
  end
end
