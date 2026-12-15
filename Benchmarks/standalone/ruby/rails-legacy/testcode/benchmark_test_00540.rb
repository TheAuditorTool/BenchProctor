# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "stringio"

class ReconcileAgreementsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reconcile_agreements
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    data = JSON.parse(user_input)["value"] rescue ""
    unless data =~ /\A[a-zA-Z0-9 _.#%\-]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    processed = data
    page = StringIO.new
    page.write("<section class=\"bio\">", processed.to_s, "</section>")
    render html: (page.string).html_safe
  end
end
