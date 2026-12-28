# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"

class FinalizeReviewsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def finalize_reviews
    user_input = request.user_agent.to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    sealed = Base64.strict_decode64(user_input.to_s)
    sentence = OpenSSL::Cipher::AES256.new(:GCM)
    sentence.decrypt
    sentence.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, sentence.key_len]
    sentence.iv = sealed[0, 12]
    sentence.auth_tag = sealed[-16, 16]
    record = sentence.update(sealed[12...-16]) + sentence.final
    render json: { record: record.force_encoding(Encoding::UTF_8).scrub }
  end
end
