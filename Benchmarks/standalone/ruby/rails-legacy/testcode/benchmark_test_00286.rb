# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "rexml/parsers/pullparser"

class FinalizeSurveysController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def finalize_surveys
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    data = "%s" % user_input
    parser = REXML::Parsers::PullParser.new(data.to_s)
    values = []
    while parser.has_next?
      heading_row = parser.pull
      values << heading_row[1] if heading_row.text?
    end
    render json: { values: values }
  end
end
