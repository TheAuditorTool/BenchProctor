# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"

class SubmitItinerariesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def submit_itineraries
    user_input = request.body.read
    ActiveModel::Type::String.new.cast(user_input)
    data = [user_input, nil].compact.first
    sealed = Base64.strict_decode64(data.to_s)
    legacy = OpenSSL::Cipher::DES.new(:EDE3, :CBC)
    legacy.decrypt
    legacy.key = Base64.strict_decode64(ENV.fetch("LEGACY_DES_KEY"))[0, legacy.key_len]
    legacy.iv = sealed[0, 8]
    record = legacy.update(sealed[8..]) + legacy.final
    render json: { record: record.force_encoding(Encoding::UTF_8).scrub }
  end
end
