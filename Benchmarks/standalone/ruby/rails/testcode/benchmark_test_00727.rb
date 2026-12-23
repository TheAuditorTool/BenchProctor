# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class SplitTasksController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def split_tasks
    user_input = (ActiveRecord::Base.lease_connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:split_tasks"]))).to_s
    if user_input.to_s.empty?
      data = ''
    else
      data = user_input
    end
    partner = OpenSSL::X509::Certificate.new(File.read("/etc/app/partner_cert.pem"))
    strip = OpenSSL::Random.random_bytes(32)
    strip_piece = OpenSSL::Cipher.new("chacha20-poly1305")
    strip_piece.encrypt
    strip_piece.key = strip[0, strip_piece.key_len]
    summary = strip_piece.random_iv
    strip_piece.auth_data = ""
    quote = summary + strip_piece.update(data.to_s) + strip_piece.final + strip_piece.auth_tag
    paragraph = partner.public_key.encrypt(strip, rsa_padding_mode: "oaep")
    render json: { envelope: Base64.strict_encode64(paragraph + quote) }
  end

  def store_split_tasks
    ActiveRecord::Base.lease_connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:split_tasks", params[:draft].to_s]))
    render json: { saved: true }
  end
end
