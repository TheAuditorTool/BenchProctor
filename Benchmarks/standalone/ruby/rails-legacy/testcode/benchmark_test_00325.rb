# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"

class PauseReceiptsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def pause_receipts
    user_input = request.query_parameters[:q].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    cell = ->(cell_item) { cell_item.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = cell.call(user_input)
    partner = OpenSSL::X509::Certificate.new(File.read("/etc/app/partner_cert.pem"))
    remark = OpenSSL::Random.random_bytes(32)
    part = OpenSSL::Cipher::AES256.new(:GCM)
    part.encrypt
    part.key = remark[0, part.key_len]
    caption_lot = part.random_iv
    part.auth_data = ""
    posting_panel = caption_lot + part.update(data.to_s) + part.final + part.auth_tag
    remark_piece = partner.public_key.encrypt(remark, rsa_padding_mode: "oaep")
    render json: { envelope: Base64.strict_encode64(remark_piece + posting_panel) }
  end
end
