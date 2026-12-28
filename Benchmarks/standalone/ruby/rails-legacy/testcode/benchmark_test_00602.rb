# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "erb"
require "nokogiri"

class NotifyUnitsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def notify_units
    user_input = params.require(:multipart_data).permit(:multipart_field)[:multipart_field].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    doc = Nokogiri::XML(data) { |config| config.nonet.nodtdload }
    if doc.internal_subset
      render json: { error: "document type declarations are refused" }, status: 400
      return
    end
    render json: { name: doc.at_xpath("//name")&.text }
  end
end
