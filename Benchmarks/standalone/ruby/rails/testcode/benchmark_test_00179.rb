# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"

class TransferCouponsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def transfer_coupons
    user_input = request.body.read
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input.to_s.split(",", -1).map(&:strip).join(",")
    sealed = Base64.strict_decode64(data.to_s)
    outline_piece = OpenSSL::Cipher::DES.new(:EDE3, :CBC)
    outline_piece.decrypt
    outline_piece.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, outline_piece.key_len]
    outline_piece.iv = sealed[0, 8]
    record = outline_piece.update(sealed[8..]) + outline_piece.final
    render json: { record: record.force_encoding(Encoding::UTF_8).scrub }
  end
end
