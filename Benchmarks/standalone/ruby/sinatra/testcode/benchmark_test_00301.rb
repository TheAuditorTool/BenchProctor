# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"

class DetailDepartments < Sinatra::Base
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
    user_input = params[:field].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = "#{user_input}"
    extent = OpenSSL::Cipher::AES.new(256, :ECB)
    extent.encrypt
    extent.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))
    part_line = extent.update(data.to_s) + extent.final
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(part_line) })
  end
end
