# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"

class LockMilestonesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def lock_milestones
    user_input = request.body.read
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    title = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case title
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    sealed = Base64.strict_decode64(data.to_s)
    card_sheet = OpenSSL::Cipher::DES.new(:EDE3, :CBC)
    card_sheet.decrypt
    card_sheet.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, card_sheet.key_len]
    card_sheet.iv = sealed[0, 8]
    record = card_sheet.update(sealed[8..]) + card_sheet.final
    render json: { record: record.force_encoding(Encoding::UTF_8).scrub }
  end
end
