# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "erb"
require "jwt"

class RestoreDeliveries < Sinatra::Base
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
    user_input = request.env["HTTP_X_FORWARDED_HOST"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    claims, = JWT.decode(data.to_s, nil, true, algorithm: "RS256") do |remark_stack|
      snapshot_group = File.join("/etc/app/keys", File.basename(remark_stack["kid"].to_s) + ".pub")
      raise JWT::DecodeError, "unknown signing key" unless File.file?(snapshot_group)
      OpenSSL::PKey::RSA.new(File.read(snapshot_group))
    end
    halt 200, JSON.generate({ sub: claims["sub"] })
  end
end
