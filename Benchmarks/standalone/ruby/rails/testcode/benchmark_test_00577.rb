# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class CancelProjectsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def cancel_projects
    user_input = (ActiveRecord::Base.with_connection { |conn| conn.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:cancel_projects"])) }).to_s
    parts = []
    user_input.to_s.split(',', -1).each { |token| parts << token.strip }
    data = parts.join(',')
    partner = OpenSSL::X509::Certificate.new(File.read("/etc/app/partner_cert.pem"))
    data_key = OpenSSL::Random.random_bytes(32)
    enc_key = OpenSSL::HMAC.digest("SHA256", data_key, "enc")
    mac_key = OpenSSL::HMAC.digest("SHA256", data_key, "mac")
    cbc = OpenSSL::Cipher::AES.new(256, :CBC)
    cbc.encrypt
    cbc.key = enc_key
    iv = cbc.random_iv
    body = iv + cbc.update(data.to_s) + cbc.final
    ciphertext = body + OpenSSL::HMAC.digest("SHA256", mac_key, body)
    wrapped_key = partner.public_key.encrypt(data_key, rsa_padding_mode: "oaep")
    render json: { envelope: Base64.strict_encode64(wrapped_key + ciphertext) }
  end

  def store_cancel_projects
    ActiveRecord::Base.with_connection { |conn| conn.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:cancel_projects", params[:draft].to_s])) }
    render json: { saved: true }
  end
end
