# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"

class NotifyTasksController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def notify_tasks
    user_input = request.body.read
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    caption = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case caption
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    sealed = Base64.strict_decode64(data.to_s)
    notice_item = OpenSSL::HMAC.digest("SHA256", Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY")), "enc")
    chunk_stack = OpenSSL::HMAC.digest("SHA256", Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY")), "mac")
    raise ArgumentError, "bad record" unless OpenSSL.fixed_length_secure_compare(OpenSSL::HMAC.digest("SHA256", chunk_stack, sealed[0...-32]), sealed[-32, 32])
    notice_leaf = OpenSSL::Cipher::AES.new(256, :CBC)
    notice_leaf.decrypt
    notice_leaf.key = notice_item
    notice_leaf.iv = sealed[0, 16]
    record = notice_leaf.update(sealed[16...-32]) + notice_leaf.final
    render json: { record: record.force_encoding(Encoding::UTF_8).scrub }
  end
end
