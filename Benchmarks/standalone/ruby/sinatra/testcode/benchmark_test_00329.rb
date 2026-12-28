# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"

class ResumePositions < Sinatra::Base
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
    user_input = request.env["HTTP_USER_AGENT"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input.split(/[ \t]+/).join(" ")
    partner = OpenSSL::X509::Certificate.new(File.read("/etc/app/partner_cert.pem"))
    extent = OpenSSL::Random.random_bytes(32)
    remark_stack = OpenSSL::HMAC.digest("SHA256", extent, "enc")
    page = OpenSSL::HMAC.digest("SHA256", extent, "mac")
    note = OpenSSL::Cipher::AES.new(256, :CBC)
    note.encrypt
    note.key = remark_stack
    panel = note.random_iv
    sheet_line = panel + note.update(data.to_s) + note.final
    row_page = sheet_line + OpenSSL::HMAC.digest("SHA256", page, sheet_line)
    block_item = partner.public_key.encrypt(extent, rsa_padding_mode: "oaep")
    content_type :json
    JSON.generate({ envelope: Base64.strict_encode64(block_item + row_page) })
  end
end
