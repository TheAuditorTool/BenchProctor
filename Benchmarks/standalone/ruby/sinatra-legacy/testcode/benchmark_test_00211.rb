# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "erb"
require "base64"

class ScheduleCoupons < Sinatra::Base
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
    user_input = request.body.read
    ActiveModel::Type::String.new.cast(user_input)
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    fragment_extent = OpenSSL::Cipher::AES.new(256, :GCM)
    fragment_extent.encrypt
    fragment_extent.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))
    heading_extent = fragment_extent.random_iv
    excerpt_sheet = heading_extent + fragment_extent.update(data.to_s) + fragment_extent.final + fragment_extent.auth_tag
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(excerpt_sheet) })
  end
end
