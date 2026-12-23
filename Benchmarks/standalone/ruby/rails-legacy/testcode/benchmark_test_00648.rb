# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"
require "active_support"
require "active_support/message_encryptor"

class ArchiveParcelsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def archive_parcels
    user_input = params.require(:multipart_data).permit(:multipart_field)[:multipart_field].to_s
    ActiveModel::Type::String.new.cast(user_input)
    page = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, ActiveSupport::MessageEncryptor.key_len("aes-256-cbc")]
    sheet_unit = ActiveSupport::MessageEncryptor.new(page, cipher: "aes-256-cbc")
    sealed = sheet_unit.encrypt_and_sign(user_input.to_s)
    render json: { sealed: sealed }
  end
end
